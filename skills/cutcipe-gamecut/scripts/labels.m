#import <Foundation/Foundation.h>
#import <Vision/Vision.h>
int main(int argc, const char **argv) {
 @autoreleasepool {
  NSMutableArray *all=[NSMutableArray array];
  for(int i=1;i<argc;i++) @autoreleasepool {
   NSURL *url=[NSURL fileURLWithPath:[NSString stringWithUTF8String:argv[i]]];
   BOOL animals=getenv("GAMECUT_PETS")!=NULL;
   VNImageBasedRequest *req=animals?[VNRecognizeAnimalsRequest new]:[VNClassifyImageRequest new];
   req.usesCPUOnly=YES;
   VNImageRequestHandler *handler=[[VNImageRequestHandler alloc]initWithURL:url options:@{}];
   NSError *err=nil;
   if(![handler performRequests:@[req] error:&err]) {NSLog(@"%@",err);return 1;}
   NSMutableDictionary *row=[NSMutableDictionary dictionary];
   if(animals) {
    for(VNRecognizedObjectObservation *o in req.results) {
     CGRect r=o.boundingBox;
     if(o.confidence>0.15) {
      row[@"box"]=@[@(r.origin.x),@(1-r.origin.y-r.size.height),@(r.size.width),@(r.size.height)];
      break;
     }
    }
   } else for(VNClassificationObservation *o in req.results) {
    if(o.confidence<0.015 || row.count>=28)break;
    row[o.identifier]=@(round(o.confidence*1000)/1000.);
   }
   [all addObject:row];
  }
  NSData *d=[NSJSONSerialization dataWithJSONObject:all options:0 error:NULL];
  fwrite(d.bytes,1,d.length,stdout);
 }
 return 0;
}
